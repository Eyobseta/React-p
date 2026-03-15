import React, { useState } from 'react';
import './style.css';
import data from './data';

export default function Accordion() {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  function handleSingleAccordion(id) {
    setSelected(id === selected ? null : id);
  }

  function handleMultipleAccordion(id) {
    const copyMultiple = [...multiple];
    const index = copyMultiple.indexOf(id);

    if (index !== -1) {
      copyMultiple.splice(index, 1);
    } else {
      copyMultiple.push(id);
    }

    setMultiple(copyMultiple);
  }

  return (
    <div className='wrapper'>
      <h2 className='mainTitle'>Accordion</h2>

      <button
        className='Btn'
        onClick={() => setEnableMultiSelection(!enableMultiSelection)}
      >
        {enableMultiSelection ? 'Disable' : 'Enable'} Multiple Accordion
      </button>

      <div className='accordion'>
        {data && data.length > 0 ? (
          data.map((dataItem) => {
            const isOpen = enableMultiSelection
              ? multiple.includes(dataItem.id)
              : selected === dataItem.id;

            return (
              <div key={dataItem.id} className='item'>
                <h3
                  className='question'
                  onClick={() =>
                    enableMultiSelection
                      ? handleMultipleAccordion(dataItem.id)
                      : handleSingleAccordion(dataItem.id)
                  }
                >
                  {dataItem.question}{' '}
                  <span className='openIcon'>{isOpen ? '-' : '+'}</span>
                </h3>

                {isOpen ? (
                  <p className='answer'>{dataItem.answer}</p>
                ) : null}
              </div>
            );
          })
        ) : (
          <div>Data Not Found</div>
        )}
      </div>
    </div>
  );
}