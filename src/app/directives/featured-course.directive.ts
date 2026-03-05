import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
    selector: '[appFeaturedCourse]',
    standalone: true
})
export class FeaturedCourseDirective implements OnInit {

    @Input() appFeaturedCourse: boolean = false;

    constructor(
        private el: ElementRef,
        private renderer: Renderer2
    ) { }

    ngOnInit() {
        if (this.appFeaturedCourse) {
            // Add featured styling
            this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #FFD700');
            this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 4px 20px rgba(255, 215, 0, 0.3)');
            this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');

            // Create featured badge
            const badge = this.renderer.createElement('div');
            const text = this.renderer.createText('Featured');
            this.renderer.appendChild(badge, text);

            this.renderer.setStyle(badge, 'position', 'absolute');
            this.renderer.setStyle(badge, 'top', '-10px');
            this.renderer.setStyle(badge, 'right', '10px');
            this.renderer.setStyle(badge, 'background', 'linear-gradient(135deg, #FFD700, #FFA500)');
            this.renderer.setStyle(badge, 'color', '#000');
            this.renderer.setStyle(badge, 'padding', '4px 12px');
            this.renderer.setStyle(badge, 'border-radius', '12px');
            this.renderer.setStyle(badge, 'font-size', '12px');
            this.renderer.setStyle(badge, 'font-weight', 'bold');
            this.renderer.setStyle(badge, 'z-index', '10');
            this.renderer.setStyle(badge, 'box-shadow', '0 2px 8px rgba(0,0,0,0.2)');

            this.renderer.appendChild(this.el.nativeElement, badge);
        }
    }
}
