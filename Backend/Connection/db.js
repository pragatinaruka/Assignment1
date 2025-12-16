/*
*********************************************************************************************************
 *  @File Name      :   db.connection.js
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Date           :   12-12-2025
 *  @Description    :   MySQL database connection configuration using mysql2
 *
 *******************************************************************************************************
 *  JIRA ID     Developer                                   TITLE
 *  EZ-5        Pragati Naruka (pragati.naruka@antrazal.com) Progressive add products LWC component development
 *********************************************************************************************************
*/
import mysql2 from "mysql2" 
import dotenv from "dotenv" 
dotenv.config();
/**
 *   Code block brief    :   Creation of MySQL connection pool using environment variables
 *   Author              :   Pragati Naruka (pragati.naruka@antrazal.com)
 *   Company             :   Antrazal
 *   Date                :   12-12-2025
 *   STARTS HERE
 */
 const pool = mysql2.createPool({ 
    host: process.env.MYSQL_HOST,
     user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      
      database: process.env.MYSQL_DATABASE, 
      port: process.env.MYSQL_PORT, 
      
      waitForConnections:true, 
      
      connectionLimit: 10,
      
      queueLimit: 0, 
    }) 
    /**
 *   Code block brief    :   Creation of MySQL connection pool using environment variables
 *   Author              :   Pragati Naruka (pragati.naruka@antrazal.com)
 *   Company             :   Antrazal
 *   Date                :   12-12-2025
 *   ENDS HERE
 */

/*
*********************************************************
 *  @Method Name    :   pool.promise
 *  @Author         :   Pragati Naruka (pragati.naruka@antrazal.com)
 *  @Company        :   Antrazal
 *  @Description    :   Exports promise-based MySQL connection pool
 *  @Param          :   NA
 *  @Return         :   Promise-based MySQL pool instance
*********************************************************
*/
      export default pool.promise();