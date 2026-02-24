import React from "react";

const SECURITY_CODE = '1234';

function UseReducer({ name }) {
    const [state, dispatch] = React.useReducer(reducer, initialState);

    React.useEffect(() => {
        if (state.loading) {
            setTimeout(() => {
                if (state.value === SECURITY_CODE) {
                    dispatch({ type: 'CONFIRM' });
                } else {
                    dispatch({ type: 'ERROR' });
                }
            }, 3000);
        }
    }, [state.loading]);

    if (!state.deleted && !state.confirmed) {
        return (
            <div className="component">
                <h2 className="title">Delete {name}</h2>

                <p className="description">Enter the security code</p>

                {(state.error && !state.loading) && (
                    <p className="error">Error: code is incorrect</p>
                )}

                {state.loading && (
                    <p className="loading">Loading...</p>
                )}

                <input
                    className="input"
                    placeholder="Security code"
                    value={state.value}
                    onChange={(event) => {
                        dispatch({ type: 'WRITE', payload: event.target.value });
                    }}
                />

                <button
                    className="button primary"
                    onClick={() => dispatch({ type: 'CHECK' })}
                    disabled={state.loading}
                >
                    Submit
                </button>
            </div>
        );
    } 
    else if (state.confirmed && !state.deleted) {
        return (
            <div className="component">
                <h2 className="title">Confirm Deletion</h2>

                <p className="description">
                    Are you sure you want to delete {name}?
                </p>

                <button
                    className="button danger"
                    onClick={() => dispatch({ type: 'DELETE' })}
                >
                    Yes, delete
                </button>

                <button
                    className="button secondary"
                    onClick={() => dispatch({ type: 'RESET' })}
                >
                    No, cancel
                </button>
            </div>
        );
    } 
    else {
        return (
            <div className="component">
                <h2 className="title">Deleted Successfully</h2>

                <p className="description">
                    {name} was deleted.
                </p>

                <button
                    className="button primary"
                    onClick={() => dispatch({ type: 'RESET' })}
                >
                    Reset
                </button>
            </div>
        );
    }
}

const initialState = {
    value: '',
    error: false,
    loading: false,
    deleted: false,
    confirmed: false,
};

const reducerObject = (state, payload) => ({
    'CONFIRM': {
        ...state,
        error: false,
        loading: false,
        confirmed: true,
    },
    'ERROR': {
        ...state,
        error: true,
        loading: false,
    },
    'WRITE': {
        ...state,
        value: payload,
    },
    'CHECK': {
        ...state,
        loading: true,
    },
    'DELETE': {
        ...state,
        deleted: true,
    },
    'RESET': {
        ...state,
        confirmed: false,
        deleted: false,
        value: ''
    },
    default: state,
});

const reducer = (state, action) => {
    return reducerObject(state, action.payload)[action.type] || state;
};

export { UseReducer };