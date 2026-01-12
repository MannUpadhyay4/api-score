package com.example.api_score.security;

import com.example.api_score.appUser.AppUser;
import com.example.api_score.appUser.AppUserRole;
import com.example.api_score.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
public class SecurityTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JwtUtil jwtUtil;

    private AppUser testFaculty;
    private AppUser testHod;
    private String facultyToken;
    private String hodToken;

    @BeforeEach
    public void setup() {
        // Create test faculty user
        testFaculty = new AppUser(
            "Test", "Faculty", 
            "faculty@test.com", 
            passwordEncoder.encode("Test@123"),
            AppUserRole.FACULTY
        );
        testFaculty.setEnabled(true);
        testFaculty.setDepartment("Computer Science");
        testFaculty = userRepository.save(testFaculty);

        // Create test HOD user
        testHod = new AppUser(
            "Test", "HOD",
            "hod@test.com",
            passwordEncoder.encode("Test@123"),
            AppUserRole.HOD
        );
        testHod.setEnabled(true);
        testHod.setDepartment("Computer Science");
        testHod = userRepository.save(testHod);

        // Generate tokens
        facultyToken = jwtUtil.generateToken(testFaculty);
        hodToken = jwtUtil.generateToken(testHod);
    }

    @Test
    public void testAuthenticationRequired() throws Exception {
        mockMvc.perform(get("/api/v1/assessment-forms"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    public void testValidTokenAllowsAccess() throws Exception {
        mockMvc.perform(get("/api/v1/assessment-forms")
                .header("Authorization", "Bearer " + facultyToken))
            .andExpect(status().isOk());
    }

    @Test
    public void testInvalidTokenDeniesAccess() throws Exception {
        mockMvc.perform(get("/api/v1/assessment-forms")
                .header("Authorization", "Bearer invalid_token"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    public void testRoleBasedAccessControl() throws Exception {
        // Faculty cannot access all users
        mockMvc.perform(get("/api/v1/users")
                .header("Authorization", "Bearer " + facultyToken))
            .andExpect(status().isForbidden());

        // HOD can access users in their department
        mockMvc.perform(get("/api/v1/users")
                .header("Authorization", "Bearer " + hodToken))
            .andExpect(status().isOk());
    }

    @Test
    public void testLogin() throws Exception {
        String loginRequest = objectMapper.writeValueAsString(
            new LoginRequest("faculty@test.com", "Test@123")
        );

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(loginRequest))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").exists());
    }

    @Test
    public void testLoginWithWrongPassword() throws Exception {
        String loginRequest = objectMapper.writeValueAsString(
            new LoginRequest("faculty@test.com", "WrongPassword")
        );

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(loginRequest))
            .andExpect(status().isUnauthorized());
    }

    @Test
    public void testPasswordChangeRequiresOldPassword() throws Exception {
        String changeRequest = objectMapper.writeValueAsString(
            Map.of(
                "oldPassword", "WrongOld",
                "newPassword", "NewTest@123"
            )
        );

        mockMvc.perform(put("/api/v1/users/" + testFaculty.getId() + "/change-password")
                .header("Authorization", "Bearer " + facultyToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(changeRequest))
            .andExpect(status().isBadRequest());
    }

    static class LoginRequest {
        public String email;
        public String password;
        
        public LoginRequest(String email, String password) {
            this.email = email;
            this.password = password;
        }
    }
}
