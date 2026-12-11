package com.example.backend.Controller;


import com.example.backend.Entity.Employee;
import com.example.backend.Service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/Admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @GetMapping("/view")
    public List<Employee> ViewEmployee(){
        return adminService.getEmployees();
    }

    @GetMapping("/view/{id}")
    public Optional<Employee> getEmployee(@PathVariable Integer id){
        return adminService.getEmployeesById(id);
    }


    @PostMapping("/create")
    public String createEmployee(@RequestBody Employee employee){
        return adminService.createEmployee(employee.getId(), employee.getName(), employee.getContactNo(), employee.getDept(), employee.getSalary());
    }

    @PutMapping("/edit/{id}")
    public String editEmployee(@RequestBody Employee employee, @PathVariable Integer id){
        return adminService.editEmployee(employee.getId(), employee.getName(), employee.getContactNo(), employee.getDept(), employee.getSalary());
    }

    @DeleteMapping("/delete/{id}")
    public String deleteEmployee(@PathVariable Integer id){
        return adminService.deleteEmloyee(id);
    }

    @GetMapping("/search")
    public List<Employee> searchEmployee(@RequestParam String category, @RequestParam String value) {
        List<Employee> employee = adminService.search(category, value);
        return employee;
    }





}
