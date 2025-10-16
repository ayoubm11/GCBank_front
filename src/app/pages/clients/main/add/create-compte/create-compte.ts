import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CompteService } from '../../../../../core/services/compte-service';
import { Compte } from '../../../../../core/models/compte';

@Component({
  selector: 'app-create-compte',
  standalone: false,
  templateUrl: './create-compte.html',
  styleUrl: './create-compte.scss'
})
export class CreateCompte {
    public compteForm!: FormGroup;
  @Input() name: string='';
  @Input() idClient: number = 0;
  public submitted =  false;
  isSuccessed: boolean = false;
  isCourant: boolean = true;
  isEpargne: boolean = false;
  showCompteForm: boolean = false;
  constructor( private formBuilder: FormBuilder, private compteService: CompteService){}
  
ngOnInit(): void {

  this.compteForm = this.formBuilder.group({
    name: [''],
    dt: ['', [ Validators.required,]],
    balance: ['', [ Validators.required]],
    type: ['', [Validators.required ]]
   })

   this.fb.name.setValue(this.name);
  }

  get fb():any { return this.compteForm.controls; }

onSubmit() {
  this.submitted=true;
  console.log(this.compteForm.value)
  if(this.compteForm.invalid){
      return;
  }else{
     this.compteService.postComptes(<Compte>{
          decouvert: this.isCourant ? this.fb.dt.value:  0,
          tauxInteret: this.isEpargne ? this.fb.dt.value: 0,
          balance: this.fb.balance.value,
          clientId: this.idClient
     }).subscribe({
      next: (data: any) => {
          this.isSuccessed =  true;
          this.compteForm.reset();
      },
      error: (error: any) => {},
      complete: () => {}
     }) 
  }
 }

 onChangeOption ($event: any) {
   if($event.target.value ==='CC') {
    this.isCourant = true;
    this.isEpargne = false;
   }
   if($event.target.value ==='CE') {
    this.isCourant = false;
    this.isEpargne = true;
   }
 }
}
