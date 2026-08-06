type Props = {
    children: React.ReactNode;
}

function SmallPopupWrapper(props: Props) {
    return (
        <div>
            {props.children}
        </div>
    )
}

export default SmallPopupWrapper
