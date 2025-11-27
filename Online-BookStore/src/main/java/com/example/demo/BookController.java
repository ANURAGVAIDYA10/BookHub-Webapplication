package com.example.demo;

import java.awt.print.Book;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;


@Controller
public class BookController {
	@Autowired
	BookService service;
	
	@PostMapping("/addbook")
	public ResponseEntity<?>addbook(@RequestBody Books B){
		String msg=service.addbook(B);
		return ResponseEntity.ok(msg);
		
	}
	@GetMapping("/getallbooks")
	public ResponseEntity<?>getallbooks(){
		List<Books> msg= service.getallbooks();
		if(msg==null) {
			return ResponseEntity.ok("Books are not avaliable");
		}
		else {
			return ResponseEntity.ok(msg);
		}	
	}

	@DeleteMapping("/deletebook")
	public ResponseEntity<?>deletebook(@RequestParam Integer bookid){
		String msg=service.deletebook(bookid);
		return ResponseEntity.ok(msg);
	}
	@PutMapping("/updatebook")
	public ResponseEntity<?>updatebook(@RequestParam Integer bookid ,@RequestBody Books book){	
		String msg=service.updatebook(bookid,book);
		return ResponseEntity.ok(msg);
	}
	@GetMapping("/getbook")
	public ResponseEntity<?>viewbook(@RequestParam Integer bookid){
		Books b=service.viewbook(bookid);
		return ResponseEntity.ok(b);
	}
	
	
	
	
	

}
