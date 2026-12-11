package com.example.backend.Repository;

import com.example.backend.Entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    List<Employee> findByName(String Name);
    List<Employee> findByDept(String Dept);
    List<Employee> findByContactNo(String ContactNo);
    List<Employee> findBySalary(Integer Salary);
}
