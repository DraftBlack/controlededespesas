// src/app/core/services/transaction.service.ts

import { Injectable, signal, computed, effect } from '@angular/core';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root' // Disponível em toda a aplicação.
})
export class TransactionService {
  // Chave para salvar os dados no localStorage.
  private readonly STORAGE_KEY = 'transactions';

  // Usamos um Signal para reatividade. Qualquer mudança aqui, a UI vai refletir.
  // Carregamos os dados do localStorage ao iniciar o serviço.
  transactions = signal<Transaction[]>(this.loadFromStorage());

  // Signals computados para os totais do dashboard (RF005). Eles recalculam automaticamente.
  totalReceitas = computed(() =>
    this.transactions()
      .filter(t => t.type === 'receita')
      .reduce((acc, t) => acc + t.amount, 0)
  );

  totalDespesas = computed(() =>
    this.transactions()
      .filter(t => t.type === 'despesa')
      .reduce((acc, t) => acc + t.amount, 0)
  );

  saldo = computed(() => this.totalReceitas() - this.totalDespesas());

  constructor() {
    // Um Effect que reage a qualquer mudança no signal de transações e salva no localStorage.
    // Isso cumpre o requisito RF009 de forma elegante.
    effect(() => {
      this.saveToStorage(this.transactions());
    });
  }

  // Carrega as transações do localStorage.
  private loadFromStorage(): Transaction[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    // Se houver dados, converte de string JSON para objeto. Senão, retorna array vazio.
    // Também convertemos a string de data de volta para um objeto Date.
    return data ? JSON.parse(data, (key, value) => key === 'date' ? new Date(value) : value) : [];
  }

  // Salva as transações no localStorage.
  private saveToStorage(transactions: Transaction[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(transactions));
  }

  // Adiciona uma nova transação (RF001, RF002).
  addTransaction(transaction: Omit<Transaction, 'id'>): void {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID() // Gera um ID único e seguro.
    };
    this.transactions.update(current => [...current, newTransaction]);
  }

  // Atualiza uma transação existente (RF003).
  updateTransaction(updatedTransaction: Transaction): void {
    this.transactions.update(current =>
      current.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    );
  }

  // Remove uma transação (RF004).
  deleteTransaction(id: string): void {
    this.transactions.update(current => current.filter(t => t.id !== id));
  }

  // Obtém uma transação por ID, útil para o formulário de edição.
  getTransactionById(id: string): Transaction | undefined {
    return this.transactions().find(t => t.id === id);
  }
}