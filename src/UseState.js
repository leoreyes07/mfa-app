import React from "react";

const SECURITY_CODE = '1234';


function UseState({ name }) {
    const [state, setState] = React.useState({
        value: '',
        error: false,
        loading: false,
        deleted: false,
        confirmed: false,
    });

    console.log(state)


    React.useEffect(() => {
        console.log("starting effect")

        if (!!state.loading) {
            setTimeout(() => {
                console.log('starting validation')

                if (state.value === SECURITY_CODE) {
                    setState({
                        ...state,
                        error: false,
                        loading: false,
                        confirmed: true,
                        
                    })
                } else {
                    setState({
                        ...state,
                        loading: false,
                        error: true
                    })
                }
                console.log('ending validation')
            }, 3000);
        }

        console.log("ending effect")
    }, [state.loading]);

    if (!state.deleted && !state.confirmed) {
        return (
            <div>
                <h2>Delete {name}</h2>

                <p>Enter the security code</p>

                {(state.error && !state.loading) && (
                    <p>Error: code is incorrect</p>
                )}

                {state.loading && (
                    <p>Loading...</p>
                )}

                <input
                    placeholder="Security code"
                    value={state.value}
                    onChange={(event) => {
                        setState({
                            ...state,
                            value: event.target.value,
                        })
                    }}
                />
                <button
                    onClick={() => {
                        setState({
                            ...state,
                            loading: true,
                        })
                    }}
                >Submit</button>
            </div>
        );
    } else if (!!state.confirmed && !state.deleted) {
        return (
            <React.Fragment>
                <p>Confirm the deletion?</p>
                <button>Yes, delete</button>
                <button>No, cancel the deletion</button>
            </React.Fragment>
        );
    } else {
        return (
            <React.Fragment>
                <p>Deletion confirmed</p>
            </React.Fragment>
        );
    }

}

export { UseState };