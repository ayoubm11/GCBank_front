import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Compte } from '../../../../core/models/compte';
import { Client } from '../../../../core/models/client';
import { Operation } from '../../../../core/models/operation'; 
import { OperationService } from '../../../../core/services/operation-service';

@Component({
  selector: 'app-historiques',
  standalone: false,
  templateUrl: './historiques.html',
  styleUrl: './historiques.scss'
})
export class Historiques {
  public opForm!: FormGroup;
  ops: Operation[] = [] ;

  constructor( private formBuilder: FormBuilder,  private operationService: OperationService){}
  
  ngOnInit(): void {
  this.opForm = this.formBuilder.group({
    numCompte: ['', [ Validators.required]]
   })
  }

  get fb():any { return this.opForm.controls; }

  
  onKeyUp(x:any) { 
    if(x.target.value !=''){
      this.ops = [] ;
    this.operationService.getOperationsByCompte(x.target.value).subscribe({
      next: (oper: Operation[]) => {
        this.ops.push(...oper);
      },
      error: (err: any) => {
        this.ops = [] ;
      },
      complete: () => {}
    })
   }
  }
}