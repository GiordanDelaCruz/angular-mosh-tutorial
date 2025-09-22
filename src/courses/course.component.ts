import { Component } from "@angular/core";

/**
 * Component: Is a a decorator that tells Angular important meta data about a component
 *      selector: Used to reference a HTML, CSS, or ID. Usually an element is used
 *      template: Is the HTML to load
 **/
@Component({
    selector: "courses", 
    template: "<h2>Courses<h2>"
})

export class CoursesComponent {

}