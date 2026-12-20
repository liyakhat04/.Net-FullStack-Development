import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Episode, SearchShowResult, Show } from '../models/show.model';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  private readonly baseUrl = 'https://api.tvmaze.com';

  constructor(private http: HttpClient) {}

  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=0`);
  }

  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`);
  }

  searchShows(name: string): Observable<Show[]> {
    const query = encodeURIComponent(name.trim());
    return this.http
      .get<SearchShowResult[]>(`${this.baseUrl}/search/shows?q=${query}`)
      .pipe(map((results) => results.map((item) => item.show)));
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(`${this.baseUrl}/shows/${id}/episodes`);
  }
}
