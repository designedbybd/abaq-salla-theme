import "lite-youtube-embed";
import BasePage from "./base-page";
import Lightbox from "fslightbox";
window.fslightbox = Lightbox;

class Home extends BasePage {
    onReady() {
        this.initFeaturedTabs();
        this.initOudCountdowns();
    }

    /**
     * used in views/components/home/seasonal-offer.twig
     */
    initOudCountdowns() {
        document.querySelectorAll('.oud-countdown[data-end]').forEach(box => {
            let end = new Date(box.dataset.end + 'T23:59:59');
            if (isNaN(end.getTime())) {
                return;
            }
            let units = {
                days: box.querySelector('[data-unit="days"]'),
                hours: box.querySelector('[data-unit="hours"]'),
                minutes: box.querySelector('[data-unit="minutes"]'),
                seconds: box.querySelector('[data-unit="seconds"]'),
            };
            let tick = () => {
                let left = end.getTime() - Date.now();
                if (left <= 0) {
                    box.hidden = true;
                    clearInterval(timer);
                    return;
                }
                box.hidden = false;
                units.days.textContent = Math.floor(left / 86400000);
                units.hours.textContent = Math.floor(left / 3600000) % 24;
                units.minutes.textContent = Math.floor(left / 60000) % 60;
                units.seconds.textContent = Math.floor(left / 1000) % 60;
            };
            let timer = setInterval(tick, 1000);
            tick();
        });
    }

    /**
     * used in views/components/home/featured-products-style*.twig
     */
    initFeaturedTabs() {
        app.all('.tab-trigger', el => {
            el.addEventListener('click', ({ currentTarget: btn }) => {
                let id = btn.dataset.componentId;
                // btn.setAttribute('fill', 'solid');
                app.toggleClassIf(`#${id} .tabs-wrapper>div`, 'is-active opacity-0 translate-y-3', 'inactive', tab => tab.id == btn.dataset.target)
                    .toggleClassIf(`#${id} .tab-trigger`, 'is-active', 'inactive', tabBtn => tabBtn == btn);

                // fadeIn active tabe
                setTimeout(() => app.toggleClassIf(`#${id} .tabs-wrapper>div`, 'opacity-100 translate-y-0', 'opacity-0 translate-y-3', tab => tab.id == btn.dataset.target), 100);
            })
        });
        document.querySelectorAll('.s-block-tabs').forEach(block => block.classList.add('tabs-initialized'));
    }
}

Home.initiateWhenReady(['index']);