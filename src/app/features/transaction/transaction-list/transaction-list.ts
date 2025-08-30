// src/app/features/transaction/transaction-list/transaction-list.component.ts

import { Component, EventEmitter, Output, computed, input } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Transaction } from '../../../core/models/transaction.model';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './transaction-list.html',
  styleUrls: ['./transaction-list.css']
})
export class TransactionListComponent {
  // Recebe a lista de transações do componente pai.
  transactions = input.required<Transaction[]>();

  // Emite o ID da transação a ser editada ou excluída.
  @Output() edit = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  // Ordena a lista da transação mais recente para a mais antiga (RF006).
  // Usamos um `computed` signal para que a ordenação seja refeita automaticamente se a lista mudar.
  sortedTransactions = computed(() =>
    this.transactions().slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  );

  // Dispara o evento de edição.
  onEdit(id: string): void {
    this.edit.emit(id);
  }

  // Dispara o evento de exclusão.
  onDelete(id: string, description: string): void {
    // Solicita confirmação antes de excluir (RF004).
    const confirmation = confirm(`Tem certeza que deseja excluir o lançamento "${description}"?`);
    if (confirmation) {
      this.remove.emit(id);
    }
  }
}