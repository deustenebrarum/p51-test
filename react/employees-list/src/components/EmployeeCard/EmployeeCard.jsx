const EmployeeCard = ({ fullname, phoneNumber, position }) => {
  return (
    <div>
      <div>{fullname}</div>
      <div>{phoneNumber}</div>
      <div>{position}</div>
    </div>
  );
};

export default EmployeeCard;
