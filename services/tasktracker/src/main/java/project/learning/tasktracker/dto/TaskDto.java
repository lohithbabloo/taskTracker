package project.learning.tasktracker.dto;

import java.util.Date;

import lombok.Data;

@Data
public class TaskDto {
    private int id;
    private String taskTitle;
    private String taskDescription;
    private Date dueDate;
    private String status;
}
