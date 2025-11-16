package project.learning.tasktracker.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity; // Ensure this import is present
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import project.learning.tasktracker.dto.TaskDto;
import project.learning.tasktracker.operation.TaskOperation;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    @Autowired
    private TaskOperation taskOperation;

    @PostMapping("/createTask")
    public ResponseEntity<String> createTask(@RequestBody TaskDto taskDto) {
        // Placeholder implementation
        return new ResponseEntity<>(taskOperation.addTask(taskDto),HttpStatus.OK);
    }

    @GetMapping
    public ResponseEntity<List<TaskDto>> getTasks() {
        return new ResponseEntity<>(taskOperation.fetchAllTasks(),HttpStatus.OK);
    }

    @PostMapping("/updateTask")
    public ResponseEntity<String> updateTask(@RequestBody TaskDto taskDto) {
        return new ResponseEntity<>(taskOperation.updateTask(taskDto),HttpStatus.OK);
    }

    @DeleteMapping("/deleteTask")
    public ResponseEntity<String> deleteTask(@RequestParam int taskId) {
        return new ResponseEntity<>(taskOperation.deleteTask(taskId),HttpStatus.OK);
    }

    @PostMapping("/completeTask")
    public ResponseEntity<String> completeTask(@RequestParam int taskId) {
        return new ResponseEntity<>(taskOperation.markTaskAsCompleted(taskId),HttpStatus.OK);
    }
}
