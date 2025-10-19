import { Component, input } from '@angular/core';
import { TransacaoComponente } from './transacao/transacao';
import { Transacao } from '../modelos/transacao';

@Component({
  selector: 'app-extrato',
  imports: [TransacaoComponente],
  templateUrl: './extrato.html',
  styleUrl: './extrato.css'
})
export class Extrato {
transacoes = input.required<Transacao[]>();

}
