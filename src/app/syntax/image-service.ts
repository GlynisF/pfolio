import { inject, Injectable } from "@angular/core";
import { IconService } from "../icon-service";

const dir = 'projectImages';


export const colors: any[] = [
    { name: "primary", url: dir + "/designSys/primary.svg" },
    { name: "secondary", url: dir + "/designSys/secondary.svg" },
    { name: "teritary", url: dir + "/designSys/tertiary.svg" },
    { name: "light", url: dir + "/designSys/light.svg" },
    { name: "error", url: dir + "/designSys/error.svg" },
    { name: "success", url: dir + "/designSys/success.svg" },
    { name: "neutral", url: dir + "/designSys/neutral.svg" },
    { name: "gradient", url: dir + "/designSys/gradient.svg" },
];

export const typog: any[] = [
    { name: "headers", url: dir + "/designSys/typog/headers.svg", class: "typog1 typog-icon", },
    { name: "header2", url: dir + "/designSys/typog/header2.svg", class: "typog2 typog-icon" },
    { name: "header3", url: dir + "/designSys/typog/header3.svg", class: "typog3 typog-icon", },
    { name: "subtitle", url: dir + "/designSys/typog/subtitle.svg", class: "typog4 typog-icon" },
    { name: "body", url: dir + "/designSys/typog/body.svg", class: "typog5 typog-icon" },
    { name: "bold", url: dir + "/designSys/typog/bold.svg", class: "typog6 typog-icon" },
    { name: "small", url: dir + "/designSys/typog/small.svg", class: "typog7 typog-icon" },
    { name: "button", url: dir + "/designSys/typog/button.svg", class: "typog8 typog-icon" },
    { name: "links", url: dir + "/designSys/typog/links.svg", class: "typog9 typog-icon" }
];

//wireframes
export const wireframes: any[] = [
    // { name: 'wf_spread', img: sanitizer.bypassSecurityTrustResourceUrl(dir + '/wireframes/wf_spread.svg'), class: 'active frame_1 frame', divClass: 'box', label: "Syntax Gym wireframes" },
    { name: 'homepage_wf', url: dir + '/wireframes/homepage.svg', class: 'frame_2 frame', divClass: 'box', label: "Homepage" },
    { name: 'search_wf', url: dir + '/wireframes/search_classes.svg', class: 'frame_3 frame', divClass: 'box', label: "Search Classes" },
    { name: 'select_wf', url: dir + '/wireframes/select_class.svg', class: 'frame_4 frame', divClass: 'box', label: "Select Class" },
    { name: 'confirm_wf', url: dir + '/wireframes/confirmation.svg', class: 'frame_5 frame', divClass: 'box final', label: "Signup Confirmation" }
];


//hero images
export const heroImages: any[] = [
    { src: dir + '/hero_main.jpg', class: 'hero_img' },
    { src: dir + '/heroWeight.jpg', class: 'hero_img' },
    { src: dir + '/hero_swim.jpg', class: 'hero_img' },
    { src: dir + '/hero_yoga.jpg', class: 'hero_img' }
];


//prototypes
export const prototypes: any[] = [
    { name: 'homepage', url: dir + '/proto/homepage.svg', label: 'My Membership (Homepage)', id: 'homepage-proto' },
    { name: 'search_classes', url: dir + '/proto/search_classes.svg', label: 'Search Classes', id: 'search-proto' },
    { name: 'select_class', url: dir + '/proto/select_class.svg', label: 'Select Class', id: 'select-proto' },
    { name: 'class_details', url: dir + '/proto/class_details.svg', label: 'Class Details', id: 'details-proto' },
    { name: 'enrollment_confirmation', url: dir + '/proto/enrollment_confirmation.svg', label: 'Signup Confirmation', id: 'enroll-confirm-proto' },
    { name: 'confirm_date', url: dir + '/proto/confirm_date.svg', label: 'Select Date', id: 'calendar' },
    { name: 'enrollment', url: dir + '/proto/enrollment.svg', label: 'Confirm Details', id: 'confirm-details-proto' }
];

