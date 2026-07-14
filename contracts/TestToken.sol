//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/** ERC20 Token for Technical Assessment*/

contract TestToken is ERC20, Ownable {
    
uint256 public INITIAL_SUPPLY = 1000 * 10 ** 18;

    constructor()
    
    ERC20("TestToken", "STT") Ownable(msg.sender) {
      _mint(msg.sender, INITIAL_SUPPLY);
    }

    /** Only Owner can mint */
    
    function mint(address to,uint256 amount) external onlyOwner {
        require(to != address(0), "Invalid address");
        require(amount > 0, "Amount should be greater than zero");
        _mint(to, amount);
    }

    /** Burn caller tokens */

    function burn(uint256 amount) external{

        require(amount > 0, "Invalid amount");
        _burn(msg.sender, amount);
    }

    /** Returns token balance */

    function balanceOf (address account) public view override returns(uint256) {
        return super.balanceOf(account);
     }
}