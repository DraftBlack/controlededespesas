// src/app/core/models/transaction.model.ts

// Definimos as categorias possíveis como um tipo, para evitar erros de digitação.
export type Category = 'Moradia' | 'Alimentação' | 'Transporte' | 'Lazer' | 'Saúde' | 'Outros';

// A interface principal que representa uma transação (receita ou despesa).
export interface Transaction {
  id: string; // Um identificador único, essencial para editar e excluir.
  type: 'receita' | 'despesa'; // Tipo da transação.
  description: string; // Descrição, ex: "Almoço no restaurante".
  amount: number; // O valor da transação.
  date: Date; // A data em que ocorreu.
  category?: Category; // Categoria é opcional, pois receitas podem não ter.
}