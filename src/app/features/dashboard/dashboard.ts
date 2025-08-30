// src/app/features/dashboard/dashboard.component.ts

import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { TransactionService } from '../../core/services/transaction';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  // Injeta o serviço para ter acesso direto aos signals computados.
  private transactionService = inject(TransactionService);

  // Acessa os signals computados diretamente do serviço.
  // A UI será atualizada automaticamente sempre que eles mudarem.
  totalReceitas = this.transactionService.totalReceitas;
  totalDespesas = this.transactionService.totalDespesas;
  saldo = this.transactionService.saldo;
}