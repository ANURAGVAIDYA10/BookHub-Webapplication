package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

@Service
public class BookService {
	@Autowired
	BookRepository repository;
	
	public String addbook(Books B) {
		Books Bookadded=repository.findById(B.getBookid()).orElse(null);
		if(Bookadded==null) {
			repository.save(B);
			return "Book Added";
		}
		else {
			return "Book is already Present";
			
		}
		
	}
	public List<Books> getallbooks() {
		List<Books>showbooks=repository.findAll();
		return  showbooks;
		
	}
	public String deletebook(Integer bookid) {
		Books deletebook=repository.findById(bookid).orElse(null);
		if(deletebook==null) {
			return "No Book Present";
		}
		else {
			repository.delete(deletebook);
			return "Book Deleted";
		}
	}
	public String updatebook(Integer bookid,Books book) {
		Books updatedbook=repository.findById(bookid).orElse(null);
		if(updatedbook==null) {
			return "No Book is Present";
		}
		else {
			updatedbook.setBookauthor(book.getBookauthor());
			updatedbook.setBookname(book.getBookname());
			updatedbook.setBooktype(book.getBooktype());
			repository.save(updatedbook);
			return "Book -is updated ";
		}
	}
	public Books viewbook(Integer bookid) {
		Books b=repository.findById(bookid).orElse(null);
		return b;
	}

	

}
