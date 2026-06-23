import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './InfoBox.css';


export default function InfoBox({info})
{ 
    let INIT_URL='https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHVzdHl8ZW58MHx8MHx8fDA%3D'
    
   return(
    <div className="InfoBox">
       
     <div className='cardContainer'>
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={'span'}>
            
             <p> temperature: {info.temp}</p>
             <p>Humidity: {info.humidity}</p>
             <p>Max temp: {info.tempMax}</p>
             <p>Min temp: {info.tempMin}</p>
             <p>the weather can be described as {info.weather} and  feels like :{info.feelslike}</p>
            
          
        </Typography>
      </CardContent>
      
    </Card>
    </div>
    </div>
   )
}