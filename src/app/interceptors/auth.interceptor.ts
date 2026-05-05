
import { HttpInterceptorFn} from "@angular/common/http";
import { AuthService } from "../services/auth.service";


export const  loggerInterceptor: HttpInterceptorFn =(req,next) =>{
    console.log(`Request is on its way to ${req.url}`)
    const authReq= req.clone({
        headers:req.headers.set('Authorisation','Beaer the token'),
    });
    return next(authReq);
}

