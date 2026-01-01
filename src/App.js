
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import { BrowserRouter } from 'react-router-dom';
import DS from './Components/DS';
import AR from './Components/AR';
import Navbar from './Components/Navbar';
import Algebra from './Components/DataFolder/ALGEBRA/Algebra';
import Ages from './Components/DataFolder/AGES/Ages';
import Agespractice from './Components/DataFolder/AGES/Agespractice';
import Algebrapr from './Components/DataFolder/ALGEBRA/Algebrapr';
import Algebraprev from './Components/DataFolder/ALGEBRA/Algebraprev';
import Agesprevious from './Components/DataFolder/AGES/Agesprevious';
import Arg from './Components/DataFolder/ARITHMETIC GEOMETRIC/Arg';
import Argpr from './Components/DataFolder/ARITHMETIC GEOMETRIC/Argpr';
import Argprev from './Components/DataFolder/ARITHMETIC GEOMETRIC/Argprev';
import Average from './Components/DataFolder/AVERAGE/Average';
import Averagepra from './Components/DataFolder/AVERAGE/Averagepra';
import Averageprev from './Components/DataFolder/AVERAGE/Averageprev';
import Bs from './Components/DataFolder/BOAT AND STREAM/Bs';
import Bspra from './Components/DataFolder/BOAT AND STREAM/Bspra';
import Bsprev from './Components/DataFolder/BOAT AND STREAM/Bsprev';
import Cm from './Components/DataFolder/CIRCULAR MOTION/Cm';
import Cmpra from './Components/DataFolder/CIRCULAR MOTION/Cmpra';
import Cmprev from './Components/DataFolder/CIRCULAR MOTION/Cmprev';
import Coor from './Components/DataFolder/CO-ORDINATE/Coor';
import Coorpra from './Components/DataFolder/CO-ORDINATE/Coorpra';
import Cooprev from './Components/DataFolder/CO-ORDINATE/Cooprev';
import Compound from './Components/DataFolder/COMPOUND/Compound';
import Compoundpra from './Components/DataFolder/COMPOUND/Compoundpra';
import Compoundprev from './Components/DataFolder/COMPOUND/Compoundprev';
import Discount from './Components/DataFolder/DISCOUNT/Discount';
import Discountpra from './Components/DataFolder/DISCOUNT/Discountpra';
import Discountprev from './Components/DataFolder/DISCOUNT/Discountprev';
import Geometry from './Components/DataFolder/GEOMETRY/Geometry';
import Geometrypra from './Components/DataFolder/GEOMETRY/Geometrypra';
import Geometryprev from './Components/DataFolder/GEOMETRY/Geometryprev';
import Lcm from './Components/DataFolder/HCF&LCM/Lcm';
import Lcmpra from './Components/DataFolder/HCF&LCM/Lcmpra';
import Lcmprev from './Components/DataFolder/HCF&LCM/Lcmprev';
import Heightdis from './Components/DataFolder/HEIGHTS&DISTANCES/Heightdis';
import Heightdispra from './Components/DataFolder/HEIGHTS&DISTANCES/Heightdispra';
import Heightprev from './Components/DataFolder/HEIGHTS&DISTANCES/Heightprev';
import Maxim from './Components/DataFolder/MAXIMA&MINIMA/Maxim';
import Maximpra from './Components/DataFolder/MAXIMA&MINIMA/Maximpra';
import Maximprev from './Components/DataFolder/MAXIMA&MINIMA/Maximprev';
import Mn2d from './Components/DataFolder/MENSURATION2D/Mn2d';
import Mn2dpra from './Components/DataFolder/MENSURATION2D/Mn2dpra';
import Mn2dprev from './Components/DataFolder/MENSURATION2D/Mn2dprev';
import Mn3d from './Components/DataFolder/MENSURATION3D/Mn3d';
import Mn3dpra from './Components/DataFolder/MENSURATION3D/Mn3dpra';
import Mn3dprev from './Components/DataFolder/MENSURATION3D/Mn3dprev';
import Mixture from './Components/DataFolder/MIXTURE/Mixture';
import Mixturepra from './Components/DataFolder/MIXTURE/Mixturepra';
import Mixtureprev from './Components/DataFolder/MIXTURE/Mixtureprev';
import Num from './Components/DataFolder/NUMBER SYSTEM/Num';
import Numprev from './Components/DataFolder/NUMBER SYSTEM/Numprev';
import Numpra from './Components/DataFolder/NUMBER SYSTEM/Numpra';
import Partn from './Components/DataFolder/PARTNERSHIP/Partn';
import Partnprev from './Components/DataFolder/PARTNERSHIP/Partnprev';
import Partnpra from './Components/DataFolder/PARTNERSHIP/Partnpra';
import Percenatage from './Components/DataFolder/PERCENTAGE/Percenatage';
import Percentagepra from './Components/DataFolder/PERCENTAGE/Percentagepra';
import Percentageprev from './Components/DataFolder/PERCENTAGE/Percentageprev';
import Pipes from './Components/DataFolder/PIPES&CISTERN/Pipes';
import Pipespra from './Components/DataFolder/PIPES&CISTERN/Pipespra';
import Pipesprev from './Components/DataFolder/PIPES&CISTERN/Pipesprev';
import Probability from './Components/DataFolder/PROBABILITY/Probability';
import Probabilitypra from './Components/DataFolder/PROBABILITY/Probabilitypra';
import Probabilityprev from './Components/DataFolder/PROBABILITY/Probabilityprev';
import Profit from './Components/DataFolder/PROFIT&LOSS/Profit';
import Profitpra from './Components/DataFolder/PROFIT&LOSS/Profitpra';
import Profitprev from './Components/DataFolder/PROFIT&LOSS/Profitprev';
import Proportion from './Components/DataFolder/PROPORTION/Proportion';
import Proportionpra from './Components/DataFolder/PROPORTION/Proportionpra';
import Proportionprev from './Components/DataFolder/PROPORTION/Proportionprev';
import Quedratic from './Components/DataFolder/QUEDRATIC EQUATION/Quedratic';
import Quedraticpra from './Components/DataFolder/QUEDRATIC EQUATION/Quedraticpra';
import Quedraticprev from './Components/DataFolder/QUEDRATIC EQUATION/Quedraticprev';
import Race from './Components/DataFolder/RACE/Race';
import Racepra from './Components/DataFolder/RACE/Racepra';
import Raceprev from './Components/DataFolder/RACE/Raceprev';
import Ratio from './Components/DataFolder/RATIO/Ratio';
import Ratiopra from './Components/DataFolder/RATIO/Ratiopra';
import Ratioprev from './Components/DataFolder/RATIO/Ratioprev';
import Simplification from './Components/DataFolder/SIMPLIFICATION/Simplification';
import Simplificationpra from './Components/DataFolder/SIMPLIFICATION/Simplificationpra';
import Simplificationprev from './Components/DataFolder/SIMPLIFICATION/Simplificationprev';
import SimpleInt from './Components/DataFolder/SIMPLE INTEREST/SimpleInt';
import SimpleIntpra from './Components/DataFolder/SIMPLE INTEREST/SimpleIntpra';
import SimpleIntprev from './Components/DataFolder/SIMPLE INTEREST/SimpleIntprev';
import Statisticspra from './Components/DataFolder/STATISTICS/Statisticspra';
import Statisticprev from './Components/DataFolder/STATISTICS/Statisticprev';
import Statistics from './Components/DataFolder/STATISTICS/Statistics';
import Time from './Components/DataFolder/TIME,SPEED&DISTANCE/Time';
import Timepra from './Components/DataFolder/TIME,SPEED&DISTANCE/Timepra';
import Timeprev from './Components/DataFolder/TIME,SPEED&DISTANCE/Timeprev';
import Work from './Components/DataFolder/TIME&WORK/Work';
import Workpra from './Components/DataFolder/TIME&WORK/Workpra';
import Workprev from './Components/DataFolder/TIME&WORK/Workprev';
import Train from './Components/DataFolder/TRAIN/Train';
import Trainpra from './Components/DataFolder/TRAIN/Trainpra';
import Trainprev from './Components/DataFolder/TRAIN/Trainprev';
import Trignometry from './Components/DataFolder/TRIGNOMETRY/Trignometry';
import Trignometrypra from './Components/DataFolder/TRIGNOMETRY/Trignometrypra';
import Trignometryprev from './Components/DataFolder/TRIGNOMETRY/Trignometryprev';
import Wages from './Components/DataFolder/WORK&WAGES/Wages';
import Wagespra from './Components/DataFolder/WORK&WAGES/Wagespra';
import Wagesprev from './Components/DataFolder/WORK&WAGES/Wagesprev';


function App() {
  return (
    <>

      <div className="App">
        <Navbar />
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/DS' element={<DS />} />
            <Route path='/AR' element={<AR />} />
            <Route path='/home' element={<Home />} />
            <Route path='/algebra' element={<Algebra />} />
            <Route path='algebra/introduction' element={<Algebra />} />
            <Route path='algebra/preparation' element={<Algebrapr />} />
            <Route path='algebra/previous' element={<Algebraprev />} />
            <Route path='/ages' element={<Ages />} />
            <Route path='ages/introduction' element={<Ages />} />
            <Route path='ages/preparation' element={<Agespractice />} />
            <Route path='ages/previous' element={<Agesprevious />} />
            <Route path='arithmetic-progression/introduction' element={<Arg />} />
            <Route path='arithmetic-progression/preparation' element={<Argpr />} />
            <Route path='arithmetic-progression/previous' element={<Argprev />} />
            <Route path='average/introduction' element={<Average />} />
            <Route path='average/preparation' element={<Averagepra />} />
            <Route path='average/previous' element={<Averageprev />} />
            <Route path='boat-and-stream/introduction' element={<Bs />} />
            <Route path='boat-and-stream/preparation' element={<Bspra />} />
            <Route path='boat-and-stream/previous' element={<Bsprev />} />
            <Route path='circular-motion/introduction' element={<Cm />} />
            <Route path='circular-motion/preparation' element={<Cmpra />} />
            <Route path='circular-motion/previous' element={<Cmprev />} />
            <Route path='co-ordinate-geometry/introduction' element={<Coor />} />
            <Route path='co-ordinate-geometry/preparation' element={<Coorpra />} />
            <Route path='co-ordinate-geometry/previous' element={<Cooprev />} />
            <Route path='compound/introduction' element={<Compound />} />
            <Route path='compound/preparation' element={<Compoundpra />} />
            <Route path='compound/previous' element={<Compoundprev />} />
            <Route path='discount/introduction' element={<Discount />} />
            <Route path='discount/preparation' element={<Discountpra />} />
            <Route path='discount/previous' element={<Discountprev />} />
            <Route path='geometric-progression/introduction' element={<Geometry />} />
            <Route path='geometric-progression/preparation' element={<Geometrypra />} />
            <Route path='geometric-progression/previous' element={<Geometryprev />} />
            <Route path='hcf-and-lcm/introduction' element={<Lcm />} />
            <Route path='hcf-and-lcm/preparation' element={<Lcmpra />} />
            <Route path='hcf-and-lcm/previous' element={<Lcmprev />} />
            <Route path='heights-and-distances/introduction' element={<Heightdis />} />
            <Route path='heights-and-distances/preparation' element={<Heightdispra />} />
            <Route path='heights-and-distances/previous' element={<Heightprev />} />
            <Route path='maxima-and-minima/introduction' element={<Maxim />} />
            <Route path='maxima-and-minima/preparation' element={<Maximpra />} />
            <Route path='maxima-and-minima/previous' element={<Maximprev />} />
            <Route path='mensuration-2d/introduction' element={<Mn2d />} />
            <Route path='mensuration-2d/preparation' element={<Mn2dpra />} />
            <Route path='mensuration-2d/previous' element={<Mn2dprev />} />
            <Route path='mensuration-3d/introduction' element={<Mn3d />} />
            <Route path='mensuration-3d/preparation' element={<Mn3dpra />} />
            <Route path='mensuration-3d/previous' element={<Mn3dprev />} />
            <Route path='mixture/introduction' element={<Mixture />} />
            <Route path='mixture/preparation' element={<Mixturepra />} />
            <Route path='mixture/previous' element={<Mixtureprev />} />
            <Route path='number-system/introduction' element={<Num />} />
            <Route path='number-system/preparation' element={<Numpra />} />
            <Route path='number-system/previous' element={<Numprev />} />
            <Route path='partnership/introduction' element={<Partn />} />
            <Route path='partnership/preparation' element={<Partnpra />} />
            <Route path='partnership/previous' element={<Partnprev />} />
            <Route path='percentage/introduction' element={<Percenatage />} />
            <Route path='percentage/preparation' element={<Percentagepra />} />
            <Route path='percentage/previous' element={<Percentageprev />} />
            <Route path='pipes-and-cistern/introduction' element={<Pipes />} />
            <Route path='pipes-and-cistern/preparation' element={<Pipespra />} />
            <Route path='pipes-and-cistern/previous' element={<Pipesprev />} />
            <Route path='probability/introduction' element={<Probability />} />
            <Route path='probability/preparation' element={<Probabilitypra />} />
            <Route path='probability/previous' element={<Probabilityprev />} />
            <Route path='profit-and-loss/introduction' element={<Profit />} />
            <Route path='profit-and-loss/preparation' element={<Profitpra />} />
            <Route path='profit-and-loss/previous' element={<Profitprev />} />
            <Route path='proportion/introduction' element={<Proportion />} />
            <Route path='proportion/preparation' element={<Proportionpra />} />
            <Route path='proportion/previous' element={<Proportionprev />} />
            <Route path='quadratic-equation/introduction' element={<Quedratic />} />
            <Route path='quadratic-equation/preparation' element={<Quedraticpra />} />
            <Route path='quadratic-equation/previous' element={<Quedraticprev />} />
            <Route path='race/introduction' element={<Race />} />
            <Route path='race/preparation' element={<Racepra />} />
            <Route path='race/previous' element={<Raceprev />} />
            <Route path='ratio/introduction' element={<Ratio />} />
            <Route path='ratio/preparation' element={<Ratiopra />} />
            <Route path='ratio/previous' element={<Ratioprev />} />
            <Route path='simplification/introduction' element={<Simplification />} />
            <Route path='simplification/preparation' element={<Simplificationpra />} />
            <Route path='simplification/previous' element={<Simplificationprev />} />
            <Route path='simple-interest/introduction' element={<SimpleInt />} />
            <Route path='simple-interest/preparation' element={<SimpleIntpra />} />
            <Route path='simple-interest/previous' element={<SimpleIntprev />} />
            <Route path='statistics/introduction' element={<Statistics />} />
            <Route path='statistics/preparation' element={<Statisticspra />} />
            <Route path='statistics/previous' element={<Statisticprev />} />
            <Route path='time-speed-and-distance/introduction' element={<Time />} />
            <Route path='time-speed-and-distance/preparation' element={<Timepra />} />
            <Route path='time-speed-and-distance/previous' element={<Timeprev />} />
            <Route path='time-and-work/introduction' element={<Work />} />
            <Route path='time-and-work/preparation' element={<Workpra />} />
            <Route path='time-and-work/previous' element={<Workprev />} />
            <Route path='train/introduction' element={<Train />} />
            <Route path='train/preparation' element={<Trainpra />} />
            <Route path='train/previous' element={<Trainprev />} />
            <Route path='trigonometry/introduction' element={<Trignometry />} />
            <Route path='trigonometry/preparation' element={<Trignometrypra />} />
            <Route path='trigonometry/previous' element={<Trignometryprev />} />
            <Route path='work-and-wages/introduction' element={<Wages />} />
            <Route path='work-and-wages/preparation' element={<Wagespra />} />
            <Route path='work-and-wages/previous' element={<Wagesprev />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
