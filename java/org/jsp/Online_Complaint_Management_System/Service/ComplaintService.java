package org.jsp.Online_Complaint_Management_System.Service;



import java.time.LocalDate;
import java.util.List;

import org.jsp.Online_Complaint_Management_System.Entity.Complaint;
import org.jsp.Online_Complaint_Management_System.Repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository repo;

    public Complaint addComplaint(Complaint complaint) {

        complaint.setStatus("OPEN");
        complaint.setCreatedDate(LocalDate.now());

        return repo.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return repo.findAll();
    }

    public void deleteComplaint(int id) {
        repo.deleteById(id);
    }
}