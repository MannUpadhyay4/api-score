package com.example.api_score.controller;

import com.example.api_score.appUser.AppUser;
import com.example.api_score.service.UserService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('HOD', 'DEAN', 'VC')")
    public ResponseEntity<List<AppUser>> getAllUsers(Authentication authentication) {
        return ResponseEntity.ok(userService.getAllUsersForRole(authentication));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<AppUser> getUserById(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(userService.getUserForAuth(id, authentication));
    }

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<AppUser> getCurrentUser(Authentication authentication) {
        AppUser user = (AppUser) authentication.getPrincipal();
        return ResponseEntity.ok(userService.getUserById(user.getId()));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('HOD', 'DEAN', 'VC')")
    public ResponseEntity<AppUser> createUser(@Valid @RequestBody AppUser user) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(userService.createUser(user));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('VC') or (isAuthenticated() and #id == authentication.principal.id)")
    public ResponseEntity<AppUser> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody AppUser userDetails,
            Authentication authentication) {
        return ResponseEntity.ok(userService.updateUser(id, userDetails));
    }

    @PutMapping("/{id}/change-password")
    @PreAuthorize("isAuthenticated() and #id == authentication.principal.id")
    public ResponseEntity<Void> changePassword(
            @PathVariable Long id,
            @Valid @RequestBody PasswordChangeRequest request,
            Authentication authentication) {
        userService.changePassword(id, request.getOldPassword(), request.getNewPassword());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('VC')")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    public static class PasswordChangeRequest {
        @jakarta.validation.constraints.NotBlank(message = "Old password is required")
        private String oldPassword;
        
        @jakarta.validation.constraints.NotBlank(message = "New password is required")
        @jakarta.validation.constraints.Pattern(
            regexp = "^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\\S+$).{8,}$",
            message = "Password must be 8+ characters with uppercase, lowercase, digit, and special character"
        )
        private String newPassword;

        public PasswordChangeRequest() {
        }

        public PasswordChangeRequest(String oldPassword, String newPassword) {
            this.oldPassword = oldPassword;
            this.newPassword = newPassword;
        }

        public String getOldPassword() {
            return oldPassword;
        }

        public void setOldPassword(String oldPassword) {
            this.oldPassword = oldPassword;
        }

        public String getNewPassword() {
            return newPassword;
        }

        public void setNewPassword(String newPassword) {
            this.newPassword = newPassword;
        }
    }
}
