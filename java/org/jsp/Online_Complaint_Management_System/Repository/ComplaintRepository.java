package org.jsp.Online_Complaint_Management_System.Repository;

import org.jsp.Online_Complaint_Management_System.Entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintRepository extends JpaRepository<Complaint, Integer> {
}
