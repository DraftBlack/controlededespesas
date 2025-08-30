// src/app/app.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './features/dashboard/dashboard';
import { TransactionListComponent } from './features/transaction/transaction-list/transaction-list';
import { TransactionFormComponent } from './features/transaction/transaction-form/transaction-form';
import { TransactionService } from './core/services/transaction';

@Component({
  selector: 'app-root',
  standalone: true,
  // Importamos todos os nossos componentes para que possam ser usados no template.
  imports: [
    CommonModule,
    DashboardComponent,
    TransactionListComponent,
    TransactionFormComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Controle de Despesas';
  
  // Injetamos o serviço para acessar os dados e as ações.
  transactionService = inject(TransactionService);
  
  // Acessa o signal de transações diretamente do serviço.
  transactions = this.transactionService.transactions;

  // Controla a visibilidade do formulário.
  isFormVisible = false;
  // Guarda o ID da transação que está sendo editada.
  editingTransactionId: string | null = null;

  // Mostra o formulário para adicionar um novo item.
  showAddForm(): void {
    this.editingTransactionId = null;
    this.isFormVisible = true;
  }
  
  // Mostra o formulário para editar um item existente (RF003).
  editTransaction(id: string): void {
    this.editingTransactionId = id;
    this.isFormVisible = true;
  }

  // Esconde o formulário.
  hideForm(): void {
    this.isFormVisible = false;
    this.editingTransactionId = null;
  }

  // Deleta uma transação (RF004).
  deleteTransaction(id: string): void {
    this.transactionService.deleteTransaction(id);
  }
}