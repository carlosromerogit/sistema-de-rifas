import { Routes } from '@angular/router';
import { DashboardComponent } from './raffle/dashboard/dashboard-component';
import { CreateRaffle } from './raffle/dashboard/pages/create-raffle/create-raffle';
import { EditRaffle } from './raffle/dashboard/pages/edit-raffle/edit-raffle';
import { ListRaffle } from './raffle/dashboard/pages/list-raffle/list-raffle';
import { ListUsers } from './raffle/dashboard/pages/list-users/list-users';
import { ListOrders } from './raffle/dashboard/pages/list-orders/list-orders';
import { ShowOrder } from './raffle/dashboard/pages/show-order/show-order';
import { ShowUser } from './raffle/dashboard/pages/show-user/show-user';
import { ShowRaffle } from './raffle/dashboard/pages/show-raffle/show-raffle';
import { Stats } from './raffle/dashboard/pages/stats/stats';

export const routes: Routes = [
    {
        path:'dashboard',
        component: DashboardComponent,
        children:[
            {
                path:'',
                component: ListRaffle
            },
            {
                path:'stats',
                component: Stats
            },
            {
                path:'create',
                component: CreateRaffle
            },
            {
                path:'edit',
                component: EditRaffle
            },
            {
                path:'users',
                component: ListUsers
            },
            {
                path:'orders',
                component: ListOrders
            },
            {
                path:'raffle/:id',
                component: ShowRaffle
            },
            {
                path:'users/:id',
                component: ShowUser
            },
            {
                path:'orders/:id',
                component: ShowOrder
            },
            {
                path:'**',
                redirectTo: ''
            }
        ]
    }
];
