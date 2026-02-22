package org.jsp.Online_Complaint_Management_System.Controller;



import java.util.List;

import org.jsp.Online_Complaint_Management_System.Entity.Complaint;
import org.jsp.Online_Complaint_Management_System.Service.ComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "http://localhost:3000")
public class ComplaintController {

    @Autowired
    private ComplaintService service;

    @PostMapping
    public Complaint createComplaint(@RequestBody Complaint complaint) {
        return service.addComplaint(complaint);
    }

    @GetMapping
    public List<Complaint> getAllComplaints() {
        return service.getAllComplaints();
    }

    @DeleteMapping("/{id}")
    public void deleteComplaint(@PathVariable int id) {
        service.deleteComplaint(id);
    }
}