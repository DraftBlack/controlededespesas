// src/app/features/transaction/transaction-form/transaction-form.component.ts

import { Component, EventEmitter, Output, inject, input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Transaction, Category } from '../../../core/models/transaction.model';
import { TransactionService } from '../../../core/services/transaction';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './transaction-form.html',
  styleUrls: ['./transaction-form.css']
})
export class TransactionFormComponent implements OnInit {
  // Recebe o ID da transação a ser editada. Se for nulo, é um novo cadastro.
  transactionId = input<string | null>(null);

  // Emite um evento quando o formulário é salvo ou cancelado, para que o componente pai possa reagir.
  @Output() formClosed = new EventEmitter<void>();

  // Injeção de dependências moderna e limpa.
  private fb = inject(FormBuilder);
  private transactionService = inject(TransactionService);

  transactionForm!: FormGroup;
  isEditMode = false;
  transactionType: 'receita' | 'despesa' = 'despesa'; // Padrão é despesa

  // Lista de categorias para o campo de seleção.
  categories: Category[] = ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Saúde', 'Outros'];

  ngOnInit(): void {
    this.initForm();
    // Verifica se um ID foi passado para o componente.
    const id = this.transactionId();
    if (id) {
      this.isEditMode = true;
      const existingTransaction = this.transactionService.getTransactionById(id);
      if (existingTransaction) {
        this.transactionType = existingTransaction.type;
        // Preenche o formulário com os dados existentes para edição (RF003).
        this.transactionForm.patchValue({
          ...existingTransaction,
          date: new Date(existingTransaction.date).toISOString().substring(0, 10) // Formato YYYY-MM-DD
        });
      }
    }
  }

  // Inicializa a estrutura do nosso formulário reativo.
  private initForm(): void {
    this.transactionForm = this.fb.group({
      description: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      date: [new Date().toISOString().substring(0, 10), Validators.required],
      category: ['' as Category | ''] // Começa vazio
    });
    this.updateCategoryValidator();
  }

  // Altera o tipo de transação (RF002).
  setTransactionType(type: 'receita' | 'despesa'): void {
    this.transactionType = type;
    this.updateCategoryValidator();
  }

  // A categoria só é obrigatória se for uma despesa.
  private updateCategoryValidator(): void {
    const categoryControl = this.transactionForm.get('category');
    if (this.transactionType === 'despesa') {
      categoryControl?.setValidators(Validators.required);
    } else {
      categoryControl?.clearValidators();
      categoryControl?.setValue(''); // Limpa a categoria se for receita
    }
    categoryControl?.updateValueAndValidity();
  }

  // Função chamada quando o formulário é enviado.
  onSubmit(): void {
    if (this.transactionForm.invalid) {
      // Marca todos os campos como "tocados" para exibir mensagens de erro.
      this.transactionForm.markAllAsTouched();
      return;
    }

    const formValue = this.transactionForm.value;
    const transactionData = {
      type: this.transactionType,
      description: formValue.description,
      amount: formValue.amount,
      date: new Date(formValue.date),
      category: formValue.category || undefined
    };

    if (this.isEditMode && this.transactionId()) {
      // Modo de edição: chama o serviço de atualização.
      this.transactionService.updateTransaction({
        ...transactionData,
        id: this.transactionId()!
      });
    } else {
      // Modo de criação: chama o serviço de adição.
      this.transactionService.addTransaction(transactionData);
    }

    this.resetAndClose();
  }

  // Limpa o formulário e emite o evento para fechar.
  resetAndClose(): void {
    this.transactionForm.reset({
      date: new Date().toISOString().substring(0, 10)
    });
    this.isEditMode = false;
    this.formClosed.emit(); // (RF001)
  }
}