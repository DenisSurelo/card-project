import React from "react";
import PropTypes from "prop-types";
import Event from "./Event";
import { BoardWrapper } from "./Styles/PageBoard.styled";

function PageBoard({ events, icon }) {
  return (
    <BoardWrapper>
      {events.map((event, index) => (
        <Event
          key={index}
          name={event.name}
          start={event.time.start}
          end={event.time.end}
          location={event.location}
          speaker={event.speaker}
          icon={icon}
        />
      ))}
    </BoardWrapper>
  );
}

PageBoard.propTypes = {
  events: PropTypes.array.isRequired,
  icon: PropTypes.element,
};

export default PageBoard;