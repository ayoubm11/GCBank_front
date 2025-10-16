import { Component } from '@angular/core';
import { Compte } from '../../../core/models/compte';
import { OperationService } from '../../../core/services/operation-service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CompteService } from '../../../core/services/compte-service';

@Component({
  selector: 'app-versement',
  standalone: false,
  templateUrl: './versement.html',
  styleUrl: './versement.scss'
})
export class Versement {
  public opForm!: FormGroup;
  public submitted =  false;
  isSuccessed: boolean = false;
  showDetails: boolean = false;
  isError: string = '';

  compte!: Compte;

  constructor( private formBuilder: FormBuilder, 
               private compteService:CompteService,
               private operationService: OperationService){}
  
ngOnInit(): void {

  this.opForm = this.formBuilder.group({
    montant: ['', [ Validators.required,]],
    numCompte: ['', [ Validators.required]],
    type: ['', [ Validators.required]]
   })

  }

  get fb():any { return this.opForm.controls; }

onSubmit() {
  this.submitted=true;

  if(this.opForm.invalid){
      return;
  }else{
    this.operationService.operationVersments({
      numCompte: this.fb.numCompte.value, 
      amount:    this.fb.montant.value
    }).subscribe({
      next: (data) => {
        this.isError = '';
        this.isSuccessed = true;
      },
      error: (err) => {
        this.isError = err.error.message;
      },
      complete: () => {}
    })
  }
 }

onKeyUp(x:any) { 
  if(x.target.value !=''){
  this.compteService.getCompte(x.target.value, this.fb.type.value).subscribe({
    next: (c: any) => {
      let compte = c?.body;
      this.compte = <Compte>{} ;
      this.compte = <Compte>{
        numCompte: compte?.numCompte,
        createdAt: compte?.createdAt,
        balance: compte?.balance,
        tauxInteret: compte?.tauxInteret,
        decouvert: compte?.decouvert,
        client: compte?.client,
        status: compte?.status
      };
      this.showDetails =  true;     
    },
    error: (err: any) => {
      this.isError = err.error.message;
      this.compte = <Compte>{} ;
    },
    complete: () => {}
  })
 }
}
}

