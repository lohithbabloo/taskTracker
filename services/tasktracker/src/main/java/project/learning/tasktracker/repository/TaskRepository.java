package project.learning.tasktracker.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import jakarta.transaction.Transactional;
import project.learning.tasktracker.model.Task;

public interface TaskRepository extends JpaRepository<Task,Integer> {
    @Modifying
    @Transactional
    @Query("UPDATE Task t SET t.taskStatus = ?1 WHERE t.id = ?2")
    void updateStatusById(String status, int id);
}
