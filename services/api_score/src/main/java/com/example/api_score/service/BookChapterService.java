package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.BookChapter;
import com.example.api_score.repository.BookChapterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookChapterService {

    private final BookChapterRepository bookChapterRepository;

    @Autowired
    public BookChapterService(BookChapterRepository bookChapterRepository) {
        this.bookChapterRepository = bookChapterRepository;
    }

    public List<BookChapter> getAllBookChapters() {
        return bookChapterRepository.findAll();
    }

    public BookChapter getBookChapterById(Long id) {
        return bookChapterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BookChapter not found with id: " + id));
    }

    public BookChapter createBookChapter(BookChapter bookChapter) {
        return bookChapterRepository.save(bookChapter);
    }

    public BookChapter updateBookChapter(Long id, BookChapter bookChapterDetails) {
        BookChapter bookChapter = bookChapterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BookChapter not found with id: " + id));

        bookChapter.setAssessmentForm(bookChapterDetails.getAssessmentForm());
        bookChapter.setType(bookChapterDetails.getType());
        bookChapter.setTitle(bookChapterDetails.getTitle());
        bookChapter.setAuthors(bookChapterDetails.getAuthors());
        bookChapter.setPublisher(bookChapterDetails.getPublisher());
        bookChapter.setPublisherLevel(bookChapterDetails.getPublisherLevel());
        bookChapter.setIsbnIssn(bookChapterDetails.getIsbnIssn());
        bookChapter.setPeerReviewed(bookChapterDetails.getPeerReviewed());
        bookChapter.setSelfApiScore(bookChapterDetails.getSelfApiScore());
        bookChapter.setHodApiScore(bookChapterDetails.getHodApiScore());
        return bookChapterRepository.save(bookChapter);
    }

    public void deleteBookChapter(Long id) {
        if (!bookChapterRepository.existsById(id)) {
            throw new ResourceNotFoundException("BookChapter not found with id: " + id);
        }
        bookChapterRepository.deleteById(id);
    }
}
