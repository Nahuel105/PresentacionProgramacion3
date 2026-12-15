import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../Reutilizable/shared/shared-module';
import {FormBuilder, FormGroup, Validators} from '@angular/forms'

import { Router } from '@angular/router';
import { Login as LoginInterface } from '../../Interfaces/login';
import { UsuarioService } from '../../Services/usuario';
import { Utilidad } from '../../Reutilizable/utilidad';
import { email } from '@angular/forms/signals';






@Component({
  imports: [SharedModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {

  formularioLogin:FormGroup;
  ocultarPassword:boolean = true;
  mostrarLoading:boolean =false;


  constructor(private fb:FormBuilder,
    private router:Router,
    private _usuarioServicio:UsuarioService,
    private _utilidadServicio:Utilidad
  ){

    this.formularioLogin = this.fb.group({
        email:["",Validators.required],
       password:["",Validators.required]
    });

  }

  ngOnInit(): void {
    
  }


  iniciarSesion(){

    this.mostrarLoading = true;
    const request:LoginInterface={
      correo :this.formularioLogin.value.email,
      clave: this.formularioLogin.value.password,

    }

    this._usuarioServicio.iniciarSesion(request).subscribe({
      next: (data) => {
        if(data.status){
          this._utilidadServicio.guardarSesionUsuario(data.value)
          this.router.navigate(["pages"])
        }else
          this._utilidadServicio.mostrarAlerta("No se encontraron coinicidencias","Opps!")

      }, complete:()=> {
        this.mostrarLoading= false;
      }, error :()=>{
        this._utilidadServicio.mostrarAlerta("Hubo un eror","Opps!")
      } })

  }

}
