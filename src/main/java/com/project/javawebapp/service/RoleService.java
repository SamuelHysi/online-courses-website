package com.project.javawebapp.service;

import com.project.javawebapp.model.Role;
import com.project.javawebapp.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoleService {
    @Autowired
    RoleRepository roleRepository;

    public Role createRole(Role role) {
        return roleRepository.save(role);
    }

    public List<Role> getAllRoles() {
        return roleRepository.findAll();
    }

    public Optional<Role> getRoleById(Long id) {
        return roleRepository.findById(id);
    }

    public Role updateRole(Long id, Role roleDetails) {
        Optional<Role> role = roleRepository.findById(id);
        if (role.isPresent()) {
            Role existingRole = role.get();
            existingRole.setName(roleDetails.getName());
            return roleRepository.save(existingRole);
        }
        return null;
    }

    public void deleteAllRoles() {
        roleRepository.deleteAll();
    }

    public void deleteRole(Long id) {
        roleRepository.deleteById(id);
    }

}
