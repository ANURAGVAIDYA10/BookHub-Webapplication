package com.example.demo.user;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController

public class UserController {
	@Autowired
	UserService service;
	 
	@PostMapping("/adduser")
	public ResponseEntity<?>adduser(@RequestBody User u){
		String msg=service.adduser(u);
		return ResponseEntity.ok(msg);
		
	}
//	@GetMapping("/getallusers")
//	public ResponseEntity<?>getallusers(){
//		List<User>msg=service.getallusers();
//		if(msg==null) {
//			return ResponseEntity.ok("No user avaliable");
//		}
//		else{
//			return ResponseEntity.ok(msg);
//		}
//	}
	
	@PostMapping("/user/{email}/{password}")
	public ResponseEntity<?>adduser(@PathVariable String email, @PathVariable String password){
		String msg=service.getAllUsers(email, password);
		return ResponseEntity.ok(msg);
		
	}
	
	

}
