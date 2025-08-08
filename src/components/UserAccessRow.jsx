import React from "react";
import PropTypes from 'prop-types';
import { getDaysSinceUTC } from "../utils/dateUtils";



const UserAccessRow = ({user}) => {
   const {
    username,
    createDate,
    passwordChangedDate,
    lastAccessDate,
    mfaEnabled,
   } = user;


   const data = [
         username,
         createDate,
         passwordChangedDate,
         getDaysSinceUTC(passwordChangedDate),
         lastAccessDate,
         getDaysSinceUTC(lastAccessDate),
         mfaEnabled ? "Yes" : "No"
   ];


   return(
    <tr className="hover:bg-gray-50">
        {data.map((value, index) => (
            <td key={index} className="px-4 py-2 border">
                {value}
            </td>
        ))}
   </tr>
   );
};


UserAccessRow.propTypes = {
    user: PropTypes.shape({
        username: PropTypes.string.isRequired,
        createDate: PropTypes.string.isRequired,
        passwordChangedDate: PropTypes.string.isRequired,
        lastAccessDate: PropTypes.string.isRequired,
        mfaEnabled: PropTypes.bool.isRequired,
    }).isRequired
};
export default React.memo(UserAccessRow);