package com.example.api_score.controller;

import com.example.api_score.model.BookChapter;
import com.example.api_score.service.BookChapterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/book-chapters")
public class BookChapterController {

    private final BookChapterService bookChapterService;

    @Autowired
    public BookChapterController(BookChapterService bookChapterService) {
        this.bookChapterService = bookChapterService;
    }

    @GetMapping
    public List<BookChapter> getAllBookChapters() {
        return bookChapterService.getAllBookChapters();
    }

    @GetMapping("/{id}")
    public BookChapter getBookChapterById(@PathVariable Long id) {
        return bookChapterService.getBookChapterById(id);
    }

    @PostMapping
    public BookChapter createBookChapter(@RequestBody BookChapter bookChapter) {
        return bookChapterService.createBookChapter(bookChapter);
    }

    @PutMapping("/{id}")
    public BookChapter updateBookChapter(@PathVariable Long id, @RequestBody BookChapter bookChapterDetails) {
        return bookChapterService.updateBookChapter(id, bookChapterDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteBookChapter(@PathVariable Long id) {
        bookChapterService.deleteBookChapter(id);
    }
}
