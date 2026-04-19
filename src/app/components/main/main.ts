import { Component } from '@angular/core';
import { Toolsservice } from '../../services/toolsservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  public allhotels: any;
  public selectedRooms: any[] = [];
  public selectedHotelName: string = '';
  public showRooms: boolean = false;

  constructor(public tools: Toolsservice){
    this.allcards()
  }

  allcards(){
    this.tools.gethotels().subscribe((Data:any) => this.allhotels = Data)
  }

  openRooms(hotel: any){
    this.selectedHotelName = hotel.name;
    this.tools.getHotelById(hotel.id).subscribe((data: any) => {
      this.selectedRooms = data.rooms;
      this.showRooms = true;
    });
  }

  goBack(){
    this.showRooms = false;
  }
}