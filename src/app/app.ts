import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { Observable } from 'rxjs';


@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './app.html',
styleUrls: ['./app.css']
})
export class App {
title = signal('User Registration System');
Name = signal('');
Course = signal('');
Email = signal('');
Username = signal('');
Password = signal('');


students: any[] = [];


constructor(private firestore: Firestore) {
const Collection = collection(this.firestore, 'students');
collectionData(Collection, { idField: 'id' })
.subscribe(data => {
this.students = data; // Assign to array so Angular detects changes
});
}


addUser() {
const name = this.Name();
const course = this.Course();
const email = this.Email();
const username = this.Username();
const password = this.Password();


if (name && course) {
const studentsCollection = collection(this.firestore, 'students');
addDoc(studentsCollection, { name, course, email, username, password });
this.Name.set('');
this.Course.set('');
this.Email.set('');
this.Username.set('');
this.Password.set('');
}
}


deleteUser(id: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
deleteDoc(studentDoc);
}


updateUser(id: string, newName: string, newCourse: string, newEmail: string, newUN: string, newPW: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
updateDoc(studentDoc, { name: newName, course: newCourse, email: newEmail,  username: newUN, password: newPW });
}
}

