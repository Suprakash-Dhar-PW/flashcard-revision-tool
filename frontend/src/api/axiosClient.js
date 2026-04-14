import axios from 'axios';

const api = axios.create({
  baseURL: 'https://flashcard-revision-tool-2.onrender.com/api',
});

export const getCards = (deckId) => api.get(`/decks/${deckId}/cards`);
export const createCard = (deckId, data) => api.post(`/decks/${deckId}/cards`, data);
export const updateCard = (deckId, cardId, data) => api.put(`/decks/${deckId}/cards/${cardId}`, data);
export const deleteCard = (deckId, cardId) => api.delete(`/decks/${deckId}/cards/${cardId}`);

export default api;
