import {Component,type ReactNode} from 'react';
export class PageBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false};static getDerivedStateFromError(){return {failed:true}}
 render(){if(this.state.failed)return <main className="frame studio-info"><h1>Something went wrong</h1><p>Try opening the studio again.</p><a className="text-link" href="/500">Recovery options</a></main>;return this.props.children}
}
