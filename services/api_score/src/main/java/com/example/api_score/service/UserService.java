package com.example.api_score.service;

import com.example.api_score.appUser.AppUser;
import com.example.api_score.appUser.AppUserRole;
import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.repository.UserRepository;
import com.example.api_score.registration.token.ConfirmationToken;
import com.example.api_score.registration.token.ConfirmationTokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class UserService implements UserDetailsService {

    private final static String USER_NOT_FOUND_MSG = "User with email %s not found";

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;
    private final ConfirmationTokenService confirmationTokenService;

    @Autowired
    public UserService(UserRepository userRepository,
                       BCryptPasswordEncoder bCryptPasswordEncoder,
                       ConfirmationTokenService confirmationTokenService) {
        this.userRepository = userRepository;
        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
        this.confirmationTokenService = confirmationTokenService;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException(
                        String.format(USER_NOT_FOUND_MSG, email)));
    }

    public String signUpUser(AppUser appUser) {
        boolean userExists = userRepository.findByEmail(appUser.getUsername()).isPresent();

        if (userExists) {
            throw new IllegalStateException("Email already taken");
        }

        // Hash password
        String encodedPassword = bCryptPasswordEncoder.encode(appUser.getPassword());
        appUser.setPassword(encodedPassword);

        userRepository.save(appUser);

        // Generate confirmation token
        String token = UUID.randomUUID().toString();
        ConfirmationToken confirmationToken = new ConfirmationToken(
                token,
                LocalDateTime.now(),
                LocalDateTime.now().plusMinutes(15),
                appUser
        );

        confirmationTokenService.saveConfirmationToken(confirmationToken);
        return token;
    }

    @Transactional
    public int enableAppUser(String email) {
        return userRepository.enableAppUser(email);
    }

    public List<AppUser> getAllUsersForRole(Authentication authentication) {
        AppUser currentUser = (AppUser) authentication.getPrincipal();
        
        // VCs and DEANs see all users
        if (currentUser.getAppUserRole() == AppUserRole.VC || 
            currentUser.getAppUserRole() == AppUserRole.DEAN) {
            return userRepository.findAll();
        }
        
        // HODs see only users in their department
        if (currentUser.getAppUserRole() == AppUserRole.HOD) {
            return userRepository.findAll().stream()
                .filter(user -> user.getDepartment() != null && 
                               user.getDepartment().equals(currentUser.getDepartment()))
                .collect(Collectors.toList());
        }
        
        throw new AccessDeniedException("Insufficient permissions");
    }

    public AppUser getUserForAuth(Long id, Authentication authentication) {
        AppUser currentUser = (AppUser) authentication.getPrincipal();
        AppUser requestedUser = getUserById(id);
        
        // Users can always see their own profile
        if (currentUser.getId().equals(id)) {
            return requestedUser;
        }
        
        // VCs and DEANs can see all users
        if (currentUser.getAppUserRole() == AppUserRole.VC || 
            currentUser.getAppUserRole() == AppUserRole.DEAN) {
            return requestedUser;
        }
        
        // HODs can see users in their department
        if (currentUser.getAppUserRole() == AppUserRole.HOD && 
            currentUser.getDepartment() != null &&
            currentUser.getDepartment().equals(requestedUser.getDepartment())) {
            return requestedUser;
        }
        
        throw new AccessDeniedException("Insufficient permissions to view this user");
    }

    public AppUser getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    public AppUser createUser(AppUser appUser) {
        // Hash password before saving
        if (appUser.getPassword() != null && !appUser.getPassword().isEmpty()) {
            appUser.setPassword(bCryptPasswordEncoder.encode(appUser.getPassword()));
        }
        return userRepository.save(appUser);
    }

    @Transactional
    public AppUser updateUser(Long id, AppUser userDetails) {
        AppUser appUser = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        appUser.setFirstName(userDetails.getFirstName());
        appUser.setLastName(userDetails.getLastName());
        appUser.setEmail(userDetails.getUsername());
        
        // SECURITY FIX: Only update password if provided and hash it
        if (userDetails.getPassword() != null && !userDetails.getPassword().isEmpty()) {
            appUser.setPassword(bCryptPasswordEncoder.encode(userDetails.getPassword()));
        }
        
        appUser.setAppUserRole(userDetails.getAppUserRole());
        appUser.setDepartment(userDetails.getDepartment());
        appUser.setDesignation(userDetails.getDesignation());
        
        return userRepository.save(appUser);
    }

    @Transactional
    public void changePassword(Long id, String oldPassword, String newPassword) {
        AppUser user = getUserById(id);
        
        // Verify old password
        if (!bCryptPasswordEncoder.matches(oldPassword, user.getPassword())) {
            throw new IllegalStateException("Old password is incorrect");
        }
        
        // Set new password (hashed)
        user.setPassword(bCryptPasswordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found with id: " + id);
        }
        userRepository.deleteById(id);
    }
}
