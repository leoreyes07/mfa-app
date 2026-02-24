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

    const onConfirm = () => {
        setState({
            ...state,
            error: false,
            loading: false,
            confirmed: true,
        });
    };

    const onError = () => {
        setState({
            ...state,
            error: true,
            loading: false
        });
    };

    const onWrite = (newValue) => {
        setState({
            ...state,
            value: newValue,
        });
    };

    const onCheck = () => {
        setState({
            ...state,
            loading: true,
        });
    };

    const onDelete = () => {
        setState({
            ...state,
            deleted: true,
        });
    };

    const onReset = () => {
        setState({
            ...state,
            confirmed: false,
            deleted: false,
            value: ''
        });
    }

    React.useEffect(() => {
        if (state.loading) {
            setTimeout(() => {
                if (state.value === SECURITY_CODE) {
                    onConfirm();
                } else {
                    onError();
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
                        onWrite(event.target.value);
                    }}
                />

                <button
                    className="button primary"
                    onClick={onCheck}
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
                    onClick={onDelete}
                >
                    Yes, delete
                </button>

                <button
                    className="button secondary"
                    onClick={onReset}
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
                    onClick={onReset}
                >
                    Reset
                </button>
            </div>
        );
    }
}

export { UseState };