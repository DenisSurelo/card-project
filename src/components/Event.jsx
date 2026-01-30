import React from "react";
import PropTypes from "prop-types";
import { EventCard, Title, Info } from "./Styles/Event.styled";

function Event({ name, start, end, location, speaker, icon }) {
  return (
    <EventCard>
      {icon}
      <Title>🚹{name}</Title>
      <Info> 📌{location}</Info>
      <Info> 🕜{speaker}</Info>
      <Info> 📅{new Date(start).toLocaleString()} - {new Date(end).toLocaleString()}</Info>
    </EventCard>
  );
}

Event.propTypes = {
  name: PropTypes.string.isRequired,
  start: PropTypes.string.isRequired,
  end: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  speaker: PropTypes.string.isRequired,
  icon: PropTypes.element,
};

export default Event;