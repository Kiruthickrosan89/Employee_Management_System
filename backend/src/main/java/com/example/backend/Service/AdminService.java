package com.example.backend.Service;


import com.example.backend.Entity.Employee;
import com.example.backend.Repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class AdminService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Employee> getEmployees() {
        return employeeRepository.findAll();
    }


    public String createEmployee(Integer id, String name, String contactNo, String dept, Integer salary) {
        Employee employee = new Employee(id, name, contactNo, dept, salary);
        employeeRepository.save(employee);
        return "Employee Created Sucessfully";
    }

    public String editEmployee(Integer id, String name, String contactNo, String dept, Integer salary) {

        Employee employee = employeeRepository.findById(id).orElseThrow( () -> new RuntimeException("Employee Not found "));

        employee.setName(name);
        employee.setContactNo(contactNo);
        employee.setDept(dept);
        employee.setSalary(salary);

        employeeRepository.save(employee);
        return "Employee Details has been Sucessfully Edited";

    }

    public String deleteEmloyee(Integer id) {
        employeeRepository.deleteById(id);
        return "User Details has been Sucessfully Deleted";
    }


    public List<Employee> search(String category, String value) {

        if (category == null || value == null || value.isBlank()) {
            return List.of();
        }

        switch (category) {

            case "id":
                return Collections.singletonList(employeeRepository.findById(Integer.parseInt(value)).orElseThrow(() -> new RuntimeException("Employee Not found ")));

            case "name":
                return employeeRepository.findByName(value);

            case "dept":
                return employeeRepository.findByDept(value);

            case "contactNo":
                return employeeRepository.findByContactNo(value);

            case "salary":
                return employeeRepository.findBySalary(Integer.parseInt(value));

            default:
                return List.of();
        }
    }
    public Optional<Employee> getEmployeesById(Integer id) {
       return  employeeRepository.findById(id);
    }
}
