import React from 'react';
import clsx from 'classnames';

interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    toolbar?: React.ReactNode;
}

const Box: React.FC<BoxProps> = ({ title, toolbar, className, children, ...rest }) => {
    return (
        <div className={clsx('box', className)} {...rest}>
            {(title || toolbar) && (
                <div className="box__header">
                    {title && <h3 className="box__title">{title}</h3>}
                    {toolbar && <div className="box__tools">{toolbar}</div>}
                </div>
            )}
            <div className="box__body">{children}</div>
        </div>
    );
};

export default Box;