import { Component } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default class AppErrorBoundary extends Component {
  constructor(props){super(props);this.state={error:null};}
  static getDerivedStateFromError(error){return{error};}
  componentDidCatch(error,info){console.error('Admin interface error',error,info);}
  render(){if(!this.state.error)return this.props.children;return <main className="fatal-error"><span><AlertTriangle/></span><h1>We could not display this page</h1><p>The data may be incomplete or the page may need to be refreshed. Your records have not been changed.</p><button onClick={()=>window.location.reload()}><RefreshCw/>Reload workspace</button></main>;}
}
