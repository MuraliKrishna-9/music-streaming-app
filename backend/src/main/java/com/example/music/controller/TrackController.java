package com.example.music.controller;

import com.example.music.model.Track;
import com.example.music.repository.TrackRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tracks")
@CrossOrigin(origins = "*")
public class TrackController {
    private final TrackRepository repo;

    public TrackController(TrackRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Track> all() { return repo.findAll(); }

    @PostMapping
    public Track create(@RequestBody Track track) { return repo.save(track); }

    @GetMapping("/{id}")
    public Track get(@PathVariable Long id) { return repo.findById(id).orElseThrow(); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
