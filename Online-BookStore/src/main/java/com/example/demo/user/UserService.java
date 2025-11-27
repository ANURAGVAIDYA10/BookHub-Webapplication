package com.example.demo.user;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
	@Autowired
	UserRepository repository;
	
	public String adduser(User u) {
		User useradded=null;
		 useradded=repository.findByEmail(u.getEmail());
		 System.out.println(u);
			if(useradded==null) {
				repository.save(u);
				return "User Added";
				
			}
			else {
				return"User Already Exists";
			}
		}
	
	public String getAllUsers(String email, String password) {
	    List<User> showuser = repository.findAll();  // Assuming repository.findAll() returns a list of all users

	    // Loop through all users
	    for (User user : showuser) {
	        // Check if email and password match
	    	System.out.println(user.getEmail());
	        if (user.getEmail().equals(email) && user.getPassword().equals(password)) {
	        	
	            return "User exists";  // If a match is found, return immediately
	        }
	    }

	    // If no match is found, return "user not found"
	    return "user not found";
	}


}
