import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA5eJhCG_LsVaJp4p-ewbhHNlU291XyHYg",
  authDomain: "angular-task-board-v2.firebaseapp.com",
  projectId: "angular-task-board-v2",
  storageBucket: "angular-task-board-v2.firebasestorage.app",
  messagingSenderId: "921119232023",
  appId: "1:921119232023:web:69454f3d9437c8847c0c52",
  measurementId: "G-R7N1NFXGMK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

import { AppModule } from "./app-module";

@Component({
  imports: [RouterOutlet, AppModule, FontAwesomeModule],
  selector: "tb-root",
  styleUrl: "./app.less",
  templateUrl: "./app.html",
})
export class App {
  protected readonly title = signal("angular-task-board");
}
