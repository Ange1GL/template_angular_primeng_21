import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class LoaderService {
    private _loading = new BehaviorSubject<boolean>(false);
    public readonly loading$ = this._loading.asObservable();
    private requestsCount = 0;
    show() {
        console.log('Showing loader. Current requests count:', this.requestsCount + 1);
        this.requestsCount++;
        this._loading.next(true);
    }
    hide() {
        console.log('Hiding loader. Current requests count:', this.requestsCount - 1);
        this.requestsCount--;
        if (this.requestsCount <= 0) {
            this.requestsCount = 0;
            this._loading.next(false);
        }
    }
}
