package com.danvankheo;

import com.danvankheo.models.Role;
import com.danvankheo.models.RoleName;
import com.danvankheo.models.User;
import com.danvankheo.repositories.RoleRepository;
import com.danvankheo.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashSet;
import java.util.Set;

@SpringBootApplication
public class DanVanKheoApplication implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder encoder;

    public static void main(String[] args) {
        SpringApplication.run(DanVanKheoApplication.class, args);
    }

    @Override
    public void run(String... args) throws Exception {
        // Khởi tạo Roles nếu chưa có
        if (roleRepository.count() == 0) {
            roleRepository.save(new Role(RoleName.ROLE_ADMIN));
            roleRepository.save(new Role(RoleName.ROLE_OFFICER));
            roleRepository.save(new Role(RoleName.ROLE_LOCAL));
            roleRepository.save(new Role(RoleName.ROLE_USER));
        }

        // Tạo tài khoản canbo
        if (!userRepository.existsByUsername("canbo")) {
            User officer = new User("canbo", "canbo@gmail.com", encoder.encode("123456"), "Cán bộ biên tập");
            Set<Role> roles = new HashSet<>();
            Role officerRole = roleRepository.findByName(RoleName.ROLE_OFFICER).orElseThrow();
            roles.add(officerRole);
            officer.setRoles(roles);
            userRepository.save(officer);
        }
        
        // Tạo tài khoản admin
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User("admin", "admin@gmail.com", encoder.encode("123456"), "Quản trị viên");
            Set<Role> roles = new HashSet<>();
            Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN).orElseThrow();
            roles.add(adminRole);
            admin.setRoles(roles);
            userRepository.save(admin);
        }
    }
}

