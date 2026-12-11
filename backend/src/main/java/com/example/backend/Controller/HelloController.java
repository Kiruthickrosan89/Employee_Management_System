package com.example.backend.Controller;


import com.example.backend.Entity.Employee;
import com.example.backend.Service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/Employee")
public class HelloController {

    @Autowired
    private AdminService adminService;

    @GetMapping("/view")
    public List<Employee> hello(){
        return adminService.getEmployees();
    }

}
