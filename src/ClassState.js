import React from "react";
import { Loading } from './Loading';

const SECURITY_CODE = '1234';

class ClassState extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            value: '',
            error: false,
            loading: false,
        };
    }

    /*     UNSAFE_componentWillMount() {
    
        }
        componentDidMount() {
    
        } */

    componentDidUpdate() {
        console.log("Update")

        if (!!this.state.loading) {
            setTimeout(() => {
                console.log('starting validation')

                if (SECURITY_CODE === this.state.value) {
                    this.setState({ error: false, loading: false})
                } else {
                    this.setState({ error: true, loading: false })
                }
                console.log('ending validation')
            }, 3000);
        }
    }

    render() {
        return (
            <div>
                <h2>Delete {this.props.name}</h2>

                <p>Enter the security code</p>

                {(this.state.error && !this.state.loading) && (
                    <p>Error: code is incorrect</p>
                )}

                {this.state.loading && (
                    <Loading />
                )}

                <input 
                placeholder="Security code" 
                value={this.state.value}
                onChange={(event) => {
                    this.setState({ value: event.target.value })
                }}
                />
                <button
                    onClick={() => this.setState({ loading: true })}
                >Submit</button>
            </div>
        );
    }
}

export { ClassState };